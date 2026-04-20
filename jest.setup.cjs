// Jest'te React Testing Library DOM matcher'ları (toBeInTheDocument vb.) aktif eder
require("@testing-library/jest-dom");

// Node.js ortamında bazı browser API'leri (TextEncoder/TextDecoder) yoktur
// Bu yüzden test sırasında hata almamak için polyfill eklenir
const { TextEncoder, TextDecoder } = require("node:util");

if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === "undefined") {
  global.TextDecoder = TextDecoder;
}
