import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Radio } from './Radio';

const meta = {
  component: Radio,
  args: { name: 'agreed', children: 'Yes, they said yes' },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
/** Buttons in a row, one of them picked. */
export const Pills: Story = {
  render: () => (
    <fieldset>
      <legend>You’re reaching out as</legend>
      <Radio pill name="as" value="university" defaultChecked>
        University
      </Radio>{' '}
      <Radio pill name="as" value="other">
        Something else
      </Radio>
    </fieldset>
  ),
};
/** Joined, and in a color of their own. */
export const Joined: Story = {
  render: () => {
    const side = (radius: string) =>
      ({
        display: 'inline-block',
        '--pill-radius': radius,
        '--pill-picked': 'var(--navy-900)',
      }) as CSSProperties;
    return (
      <fieldset>
        <legend>Compare EduFurther with</legend>
        <span style={side('var(--radius-pill) 0 0 var(--radius-pill)')}>
          <Radio pill name="with" value="google" defaultChecked>
            Google
          </Radio>
        </span>
        <span style={side('0 var(--radius-pill) var(--radius-pill) 0')}>
          <Radio pill name="with" value="groups">
            Groups
          </Radio>
        </span>
      </fieldset>
    );
  },
};
export const Group: Story = {
  render: () => (
    <fieldset>
      <legend>Have you asked them?</legend>
      <Radio name="asked" value="yes">
        Yes
      </Radio>
      <Radio name="asked" value="no">
        Not yet
      </Radio>
    </fieldset>
  ),
};
