import styles from "./form.module.css";

export default function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={styles.error}>
      <strong>Fehler:</strong> {message}
    </p>
  );
}
