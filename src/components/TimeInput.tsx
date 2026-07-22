import { TextField } from "./TextField";

type Props = { value: string; onChangeText: (value: string) => void };

export function TimeInput({ value, onChangeText }: Props) {
  return <TextField label="Час нагадування" value={value} onChangeText={onChangeText} placeholder="HH:mm" autoCapitalize="none" autoCorrect={false} helperText="Наприклад: 09:00" />;
}
