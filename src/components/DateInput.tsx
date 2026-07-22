import { TextField } from "./TextField";

type Props = { value: string; onChangeText: (value: string) => void };

export function DateInput({ value, onChangeText }: Props) {
  return <TextField label="Дата дедлайну" value={value} onChangeText={onChangeText} placeholder="YYYY-MM-DD" autoCapitalize="none" autoCorrect={false} helperText="Наприклад: 2026-03-25" />;
}
