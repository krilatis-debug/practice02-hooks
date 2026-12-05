interface StatsProps {
  total: number;
  done: number;
  left: number;
}

export function Stats({ total, done, left }: StatsProps) {
  return (
    <p>
      Усього: {total}, виконано: {done}, залишилось: {left}
    </p>
  );
}