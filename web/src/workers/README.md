# Workers

`membership.worker.ts` menjalankan `searchMembership` (engine murni di `src/engines/membership.ts`) di luar thread utama. UI mengirim `{ id, grammar, target, maxNodes }`; setiap respons membawa `id` yang sama sehingga hasil run lama diabaikan setelah reset atau cancel. Cancel dilakukan dengan `worker.terminate()`.
