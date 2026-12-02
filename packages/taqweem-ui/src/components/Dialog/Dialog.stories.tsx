import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { TextField } from '../TextField';
import { Dialog } from './Dialog';

function Demo() {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState('1448');
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Go to date</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Go to date"
        closeLabel="Close"
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Go</Button>
          </>
        }
      >
        <TextField label="Year" type="number" value={year} onChange={setYear} hint="Hijri year" />
      </Dialog>
    </>
  );
}

const meta: Meta<typeof Demo> = { title: 'Overlays/Dialog', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
