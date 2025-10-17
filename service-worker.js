// キャッシュするファイルの名前とバージョン
const CACHE_NAME = 'caries-assessment-tool-v1';
// キャッシュするファイルのリスト
const urlsToCache = [
  '/',
  'caries_activity_assessment_tool.html'
];

// インストールイベント：キャッシュを開いてファイルを保存する
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// フェッチイベント：リクエストを傍受し、キャッシュから応答するか、ネットワークから取得する
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // キャッシュにファイルがあれば、それを返す
        if (response) {
          return response;
        }
        // キャッシュになければ、ネットワークから取得する
        return fetch(event.request);
      }
    )
  );
});

// アクティベートイベント：古いキャッシュを削除する
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
