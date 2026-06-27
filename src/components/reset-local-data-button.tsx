"use client";

import { resetLocalData } from "@/lib/local-state";

const CONFIRM_MESSAGE =
  "Isso apaga tarefas criadas, status salvos e passes marcados no navegador. Deseja continuar?";

export function ResetLocalDataButton() {
  function handleReset() {
    if (!window.confirm(CONFIRM_MESSAGE)) return;
    resetLocalData();
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={handleReset}
      className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
    >
      Reset Local Data
    </button>
  );
}
