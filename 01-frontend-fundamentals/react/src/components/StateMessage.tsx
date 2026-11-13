interface Props {
  title: string;
  message: string;
  action?: React.ReactNode;
}

export function StateMessage({ title, message, action }: Props) {
  return (
    <section className="state" role="status">
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </section>
  );
}
