/* 용돈기입장 service worker — 설치 조건만 채우고, 모든 요청은 네트워크로 그대로 보낸다. */
self.addEventListener('install', function(){
  self.skipWaiting();
});
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(e){
  // 가로채지 않고 브라우저 기본 네트워크 요청으로 넘긴다 (캐시 없음).
});
