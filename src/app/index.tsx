import { TypingProvider } from '../input/keys';
import { Shell } from '../shell/Shell';

export default function Home() {
  return (
    <TypingProvider>
      <Shell />
    </TypingProvider>
  );
}
