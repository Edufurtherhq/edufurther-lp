import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StepDemo } from './StepDemo';

const steps = (['search', 'calendar_month', 'videocam'] as const).map((icon, i) => ({
  icon,
  title: `Step name ${i + 1}`,
  body: 'What happens in this step, in a sentence or two.',
  screen: <p style={{ padding: 32 }}>Screen {i + 1}</p>,
}));

const meta = {
  component: StepDemo,
  args: { title: 'From hello to a plan.', address: 'app.edufurther.org', steps },
} satisfies Meta<typeof StepDemo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
