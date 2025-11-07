import ThemeToggle from '../ThemeToggle';
import { Card } from '@/components/ui/card';

export default function ThemeToggleExample() {
  return (
    <div className="p-8 space-y-4">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Theme Toggle</h3>
            <p className="text-sm text-muted-foreground">Click to switch between light and dark mode</p>
          </div>
          <ThemeToggle />
        </div>
      </Card>
    </div>
  );
}
