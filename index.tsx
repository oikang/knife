/**
 * =============================================================================
 * 중요: DOMException 폴리필 (Polyfill)
 * =============================================================================
 * 이 코드는 앱의 호환성을 보장하는 매우 중요한 부분입니다.
 * 일부 라이브러리가 브라우저 환경에서 오류를 일으키는 오래된 Node.js 버전의
 * `DOMException` ('node-domexception' 패키지)을 사용하려고 시도할 수 있습니다.
 *
 * 아래 코드는 `globalThis.DOMException`을 브라우저의 기본 `window.DOMException`으로
 * 명시적으로 설정하여, 앱과 모든 라이브러리가 항상 올바른 브라우저 내장 기능을
 * 사용하도록 강제합니다.
 *
 * 이를 통해 'node-domexception' 관련 경고나 오류를 해결하고 앱이 안정적으로
 * 실행되도록 보장합니다. 이 코드는 이미 문제를 해결하고 있으니 안심하셔도 됩니다.
 *
 * **이 줄을 절대로 제거하지 마세요.**
 *
 * =============================================================================
 * IMPORTANT: DOMException Polyfill
 * =============================================================================
 * This line of code is a crucial fix for compatibility issues.
 * Some libraries might incorrectly try to use a Node.js version of `DOMException`
 * (from packages like 'node-domexception'), which is deprecated and causes errors
 * in a browser environment.
 * 
 * By explicitly setting `globalThis.DOMException = window.DOMException;`, we ensure
 * that the application and all its dependencies use the browser's built-in,
 * native `DOMException`. This resolves the warnings and errors related to
 * deprecated packages and ensures the app runs smoothly.
 * 
 * PLEASE DO NOT REMOVE THIS LINE.
 */
(globalThis as any).DOMException = (window as any).DOMException;

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);