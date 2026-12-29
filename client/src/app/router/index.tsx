import { Routes, Route } from "react-router";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<div>Aquazor</div>} />

      <Route path="*" element={<div>Страница не найдена</div>} />
    </Routes>
  );
}
