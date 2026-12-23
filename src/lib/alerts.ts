"use client";

import Swal from "sweetalert2";

type ConfirmationOptions = {
  title: string;
  text: string;
  confirmText?: string;
  cancelText?: string;
};

const toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3400,
  timerProgressBar: true,
  showClass: { popup: "swal2-show" },
  hideClass: { popup: "swal2-hide" },
  customClass: {
    popup: "portfolio-swal-toast",
    title: "portfolio-swal-toast-title",
    htmlContainer: "portfolio-swal-toast-text",
  },
});

export function notifySuccess(title: string, text?: string) {
  return toast.fire({ icon: "success", title, text });
}

export function notifyError(title: string, text?: string) {
  return toast.fire({ icon: "error", title, text, timer: 5200 });
}

export function notifyWarning(title: string, text?: string) {
  return toast.fire({ icon: "warning", title, text, timer: 4500 });
}

export async function confirmDestructiveAction({
  title,
  text,
  confirmText = "Ya, Lanjutkan",
  cancelText = "Batal",
}: ConfirmationOptions): Promise<boolean> {
  const result = await Swal.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    focusCancel: true,
    returnFocus: true,
    allowOutsideClick: false,
    customClass: {
      popup: "portfolio-swal-dialog",
      confirmButton: "portfolio-swal-confirm",
      cancelButton: "portfolio-swal-cancel",
    },
  });

  return result.isConfirmed;
}
