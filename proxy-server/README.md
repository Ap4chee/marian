# Proxy Server dla API UMCS

Ten serwer pośredniczy między aplikacją mobilną a API UMCS, które wymaga GET z body.

## Instalacja

```bash
cd proxy-server
npm install
```

## Uruchomienie

```bash
npm start
```

Serwer uruchomi się na porcie 3000.

## Użycie w aplikacji

Po uruchomieniu serwera, zaktualizuj URL w `useFetchData.ts`:

- Zamiast: `http://moria.umcs.lublin.pl/api/students_list`
- Użyj: `http://localhost:3000/api/students_list`

- Zamiast: `http://moria.umcs.lublin.pl/api/activity_list_for_students`
- Użyj: `http://localhost:3000/api/activity_list_for_students`

## Uwaga

Jeśli testujesz na fizycznym urządzeniu, zamień `localhost` na adres IP komputera w sieci lokalnej (np. `http://192.168.1.100:3000`).
