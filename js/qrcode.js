/* ==========================================================================
   Vidmora Official Website — Standard ISO/IEC 18004 QR Code Generator
   Generates real, phone-scannable SVG QR codes (Byte mode, ECC Level M)
   ========================================================================== */

(function (global) {
  'use strict';

  // ECC codewords per block for ECC Level M (index 1..40)
  const ECC_CODEWORDS_PER_BLOCK_M = [
    -1,
    10, 16, 26, 18, 24, 16, 18, 22, 22, 26,
    30, 22, 22, 24, 24, 28, 28, 26, 26, 26,
    26, 28, 28, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28
  ];

  // Number of error correction blocks for ECC Level M (index 1..40)
  const NUM_ECC_BLOCKS_M = [
    -1,
    1, 1, 1, 2, 2, 4, 4, 4, 5, 5,
    5, 8, 9, 9, 10, 10, 11, 13, 14, 16,
    17, 17, 18, 20, 21, 23, 25, 26, 28, 29,
    31, 33, 35, 37, 38, 40, 43, 45, 47, 49
  ];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const utf8 = unescape(encodeURIComponent(str));
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) {
      bytes.push(utf8.charCodeAt(i));
    }
    return bytes;
  }

  function appendBits(val, len, bitBuf) {
    for (let i = len - 1; i >= 0; i--) {
      bitBuf.push((val >>> i) & 1);
    }
  }

  function getNumRawDataModules(ver) {
    let result = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      const numAlign = Math.floor(ver / 7) + 2;
      result -= (25 * numAlign - 10) * numAlign - 55;
      if (ver >= 7) {
        result -= 36;
      }
    }
    return result;
  }

  function getNumDataCodewordsM(ver) {
    return (
      Math.floor(getNumRawDataModules(ver) / 8) -
      ECC_CODEWORDS_PER_BLOCK_M[ver] * NUM_ECC_BLOCKS_M[ver]
    );
  }

  function getAlignmentPatternPositions(ver) {
    if (ver === 1) return [];
    const numAlign = Math.floor(ver / 7) + 2;
    const step =
      ver === 32
        ? 26
        : Math.ceil((ver * 4 + 4) / (numAlign * 2 - 2)) * 2;
    const result = [6];
    for (let pos = ver * 4 + 10; result.length < numAlign; pos -= step) {
      result.splice(1, 0, pos);
    }
    return result;
  }

  function reedSolomonMultiply(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }

  function reedSolomonComputeDivisor(degree) {
    const result = new Array(degree).fill(0);
    result[degree - 1] = 1;
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) {
        result[j] = reedSolomonMultiply(result[j], root);
        if (j + 1 < degree) {
          result[j] ^= result[j + 1];
        }
      }
      root = reedSolomonMultiply(root, 0x02);
    }
    return result;
  }

  function reedSolomonComputeRemainder(data, divisor) {
    const result = new Array(divisor.length).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ result.shift();
      result.push(0);
      for (let j = 0; j < divisor.length; j++) {
        result[j] ^= reedSolomonMultiply(divisor[j], factor);
      }
    }
    return result;
  }

  function buildQrMatrix(text) {
    const dataBytes = toUtf8Bytes(text);

    // Choose lowest version (1..40) that fits Byte mode at ECC Level M
    let version = 1;
    for (; version <= 40; version++) {
      const ccBits = version <= 9 ? 8 : 16;
      const totalDataBits = 4 + ccBits + dataBytes.length * 8;
      if (totalDataBits <= getNumDataCodewordsM(version) * 8) {
        break;
      }
    }
    if (version > 40) {
      throw new Error('QR payload too large');
    }

    const ccBits = version <= 9 ? 8 : 16;
    const dataCapacityBytes = getNumDataCodewordsM(version);
    const dataCapacityBits = dataCapacityBytes * 8;

    const bits = [];
    appendBits(0b0100, 4, bits); // Byte mode indicator
    appendBits(dataBytes.length, ccBits, bits);
    for (let i = 0; i < dataBytes.length; i++) {
      appendBits(dataBytes[i], 8, bits);
    }

    // Terminator up to 4 zero bits
    const terminatorLen = Math.min(4, dataCapacityBits - bits.length);
    appendBits(0, terminatorLen, bits);

    // Pad to byte boundary
    while (bits.length % 8 !== 0) {
      bits.push(0);
    }

    // Pad with alternating 0xEC, 0x11 codewords
    for (let padByte = 0xec; bits.length < dataCapacityBits; padByte ^= 0xec ^ 0x11) {
      appendBits(padByte, 8, bits);
    }

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let b = 0; b < 8; b++) {
        byte = (byte << 1) | bits[i + b];
      }
      dataCodewords.push(byte);
    }

    // Split into blocks & add Reed-Solomon ECC
    const numBlocks = NUM_ECC_BLOCKS_M[version];
    const blockEccLen = ECC_CODEWORDS_PER_BLOCK_M[version];
    const rawCodewords = Math.floor(getNumRawDataModules(version) / 8);
    const numShortBlocks = numBlocks - (rawCodewords % numBlocks);
    const shortBlockLen = Math.floor(rawCodewords / numBlocks);

    const rsDiv = reedSolomonComputeDivisor(blockEccLen);
    const blocks = [];
    let offset = 0;

    for (let i = 0; i < numBlocks; i++) {
      const dataLen = shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1);
      const dat = dataCodewords.slice(offset, offset + dataLen);
      offset += dataLen;
      const ecc = reedSolomonComputeRemainder(dat, rsDiv);
      if (i < numShortBlocks) {
        dat.push(0);
      }
      blocks.push(dat.concat(ecc));
    }

    // Interleave codewords
    const allCodewords = [];
    for (let i = 0; i < blocks[0].length; i++) {
      for (let j = 0; j < blocks.length; j++) {
        if (i !== shortBlockLen - blockEccLen || j >= numShortBlocks) {
          allCodewords.push(blocks[j][i]);
        }
      }
    }

    // Prepare module & function grids
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Array(size).fill(false));
    const isFunction = Array.from({ length: size }, () => new Array(size).fill(false));

    function setFunctionModule(x, y, isDark) {
      modules[y][x] = isDark;
      isFunction[y][x] = true;
    }

    function drawFinderPattern(cx, cy) {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const dist = Math.max(Math.abs(dx), Math.abs(dy));
          const xx = cx + dx;
          const yy = cy + dy;
          if (xx >= 0 && xx < size && yy >= 0 && yy < size) {
            setFunctionModule(xx, yy, dist !== 2 && dist !== 4);
          }
        }
      }
    }

    function drawAlignmentPattern(cx, cy) {
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunctionModule(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }

    function drawFormatBits(mask) {
      // ECC Level M format bits = 0 (binary 00)
      const data = (0 << 3) | mask;
      let rem = data;
      for (let i = 0; i < 10; i++) {
        rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      }
      const bits15 = ((data << 10) | rem) ^ 0x5412;

      for (let i = 0; i <= 5; i++) {
        setFunctionModule(8, i, ((bits15 >>> i) & 1) !== 0);
      }
      setFunctionModule(8, 7, ((bits15 >>> 6) & 1) !== 0);
      setFunctionModule(8, 8, ((bits15 >>> 7) & 1) !== 0);
      setFunctionModule(7, 8, ((bits15 >>> 8) & 1) !== 0);
      for (let i = 9; i < 15; i++) {
        setFunctionModule(14 - i, 8, ((bits15 >>> i) & 1) !== 0);
      }

      for (let i = 0; i < 8; i++) {
        setFunctionModule(size - 1 - i, 8, ((bits15 >>> i) & 1) !== 0);
      }
      for (let i = 8; i < 15; i++) {
        setFunctionModule(8, size - 15 + i, ((bits15 >>> i) & 1) !== 0);
      }
      setFunctionModule(8, size - 8, true); // Dark module
    }

    function drawVersion() {
      if (version < 7) return;
      let rem = version;
      for (let i = 0; i < 12; i++) {
        rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      }
      const bits18 = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((bits18 >>> i) & 1) !== 0;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunctionModule(a, b, bit);
        setFunctionModule(b, a, bit);
      }
    }

    // Timing patterns
    for (let i = 0; i < size; i++) {
      setFunctionModule(6, i, i % 2 === 0);
      setFunctionModule(i, 6, i % 2 === 0);
    }

    // Finder patterns
    drawFinderPattern(3, 3);
    drawFinderPattern(size - 4, 3);
    drawFinderPattern(3, size - 4);

    // Alignment patterns
    const alignPos = getAlignmentPatternPositions(version);
    for (let i = 0; i < alignPos.length; i++) {
      for (let j = 0; j < alignPos.length; j++) {
        const skipCorner =
          (i === 0 && j === 0) ||
          (i === 0 && j === alignPos.length - 1) ||
          (i === alignPos.length - 1 && j === 0);
        if (!skipCorner) {
          drawAlignmentPattern(alignPos[i], alignPos[j]);
        }
      }
    }

    drawFormatBits(0);
    drawVersion();

    // Place data & ECC codewords in zigzag scan
    let bitIdx = 0;
    const totalBits = allCodewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!isFunction[y][x] && bitIdx < totalBits) {
            modules[y][x] = ((allCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
            bitIdx++;
          }
        }
      }
    }

    function applyMask(mask) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (isFunction[y][x]) continue;
          let invert = false;
          switch (mask) {
            case 0: invert = (x + y) % 2 === 0; break;
            case 1: invert = y % 2 === 0; break;
            case 2: invert = x % 3 === 0; break;
            case 3: invert = (x + y) % 3 === 0; break;
            case 4: invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
            case 5: invert = ((x * y) % 2) + ((x * y) % 3) === 0; break;
            case 6: invert = (((x * y) % 2) + ((x * y) % 3)) % 2 === 0; break;
            case 7: invert = (((x + y) % 2) + ((x * y) % 3)) % 2 === 0; break;
          }
          if (invert) modules[y][x] = !modules[y][x];
        }
      }
    }

    function finderPenaltyCountPatterns(runHistory) {
      const n = runHistory[1];
      const core =
        n > 0 &&
        runHistory[2] === n &&
        runHistory[3] === n * 3 &&
        runHistory[4] === n &&
        runHistory[5] === n;
      return (
        (core && runHistory[0] >= n * 4 && runHistory[6] >= n ? 1 : 0) +
        (core && runHistory[6] >= n * 4 && runHistory[0] >= n ? 1 : 0)
      );
    }

    function finderPenaltyTerminateAndCount(currentRunColor, currentRunLength, runHistory) {
      if (currentRunColor) {
        runHistory.pop();
        runHistory.unshift(currentRunLength);
        currentRunLength = 0;
      }
      currentRunLength += size;
      runHistory.pop();
      runHistory.unshift(currentRunLength);
      return finderPenaltyCountPatterns(runHistory);
    }

    function getPenaltyScore() {
      let result = 0;

      // Adjacent modules in row having same color & finder-like patterns
      for (let y = 0; y < size; y++) {
        let runColor = false;
        let runX = 0;
        const runHistory = [0, 0, 0, 0, 0, 0, 0];
        for (let x = 0; x < size; x++) {
          if (modules[y][x] === runColor) {
            runX++;
            if (runX === 5) result += 3;
            else if (runX > 5) result++;
          } else {
            runHistory.pop();
            runHistory.unshift(runX);
            if (!runColor) {
              result += finderPenaltyCountPatterns(runHistory) * 40;
            }
            runColor = modules[y][x];
            runX = 1;
          }
        }
        result += finderPenaltyTerminateAndCount(runColor, runX, runHistory) * 40;
      }

      // Adjacent modules in column having same color & finder-like patterns
      for (let x = 0; x < size; x++) {
        let runColor = false;
        let runY = 0;
        const runHistory = [0, 0, 0, 0, 0, 0, 0];
        for (let y = 0; y < size; y++) {
          if (modules[y][x] === runColor) {
            runY++;
            if (runY === 5) result += 3;
            else if (runY > 5) result++;
          } else {
            runHistory.pop();
            runHistory.unshift(runY);
            if (!runColor) {
              result += finderPenaltyCountPatterns(runHistory) * 40;
            }
            runColor = modules[y][x];
            runY = 1;
          }
        }
        result += finderPenaltyTerminateAndCount(runColor, runY, runHistory) * 40;
      }

      // 2x2 blocks of same color
      for (let y = 0; y < size - 1; y++) {
        for (let x = 0; x < size - 1; x++) {
          const color = modules[y][x];
          if (
            color === modules[y][x + 1] &&
            color === modules[y + 1][x] &&
            color === modules[y + 1][x + 1]
          ) {
            result += 3;
          }
        }
      }

      // Balance of dark and light modules
      let dark = 0;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (modules[y][x]) dark++;
        }
      }
      const total = size * size;
      const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
      result += k * 10;

      return result;
    }

    // Pick lowest-penalty mask pattern
    let bestMask = 0;
    let minPenalty = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      applyMask(mask);
      drawFormatBits(mask);
      const penalty = getPenaltyScore();
      if (penalty < minPenalty) {
        bestMask = mask;
        minPenalty = penalty;
      }
      applyMask(mask); // Undo
    }

    applyMask(bestMask);
    drawFormatBits(bestMask);

    return { version, size, mask: bestMask, modules };
  }

  function createSvg(text, options) {
    const opts = options || {};
    const border = typeof opts.border === 'number' ? opts.border : 3;
    const pixelSize = opts.pixelSize || 152;
    const darkColor = opts.darkColor || '#0b1b10';
    const lightColor = opts.lightColor || '#ffffff';

    const qr = buildQrMatrix(text);
    const total = qr.size + border * 2;
    const parts = [];

    for (let y = 0; y < qr.size; y++) {
      for (let x = 0; x < qr.size; x++) {
        if (qr.modules[y][x]) {
          parts.push(`M${x + border},${y + border}h1v1h-1z`);
        }
      }
    }

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(pixelSize));
    svg.setAttribute('height', String(pixelSize));
    svg.setAttribute('viewBox', `0 0 ${total} ${total}`);
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', `QR Code for ${text}`);

    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('width', String(total));
    bg.setAttribute('height', String(total));
    bg.setAttribute('fill', lightColor);
    svg.appendChild(bg);

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('fill', darkColor);
    path.setAttribute('d', parts.join(' '));
    svg.appendChild(path);

    return svg;
  }

  function renderInto(container, text, options) {
    if (!container) return;
    const sizeAttr = Number(container.getAttribute('data-qr-size')) || 152;
    container.innerHTML = '';
    container.appendChild(createSvg(text, Object.assign({ pixelSize: sizeAttr }, options)));
  }

  global.VidmoraQR = {
    buildQrMatrix,
    createSvg,
    renderInto
  };
})(typeof window !== 'undefined' ? window : globalThis);
