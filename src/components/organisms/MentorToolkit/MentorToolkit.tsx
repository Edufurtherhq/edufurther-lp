import { TOOLKIT } from '@/content/mentors';
import { APP_HOST } from '@/lib/config/env';
import { Section } from '../Section/Section';
import {
  BookingsScreen,
  CalendarScreen,
  HomeScreen,
  MessagesScreen,
  SessionScreen,
} from './screens';
import { ToolTabs } from './ToolTabs';

/** What the app does for a mentor, one tool at a time. */
export const MentorToolkit = () => (
  <Section
    ground="navy-grid"
    eyebrow="Mentoring toolkit"
    title={['Less admin.', { text: 'More meaningful mentoring.', tone: 'mint' }]}
    titleWidth={13}
    leadAt="beside"
    leadWidth={460}
    lead="EduFurther gives you the tools to organize your mentoring experience, keep conversations moving and manage everything in one place."
  >
    <ToolTabs
      label="Mentoring tools"
      address={APP_HOST}
      tools={[
        { ...TOOLKIT.workspace, page: 'Home', screen: <HomeScreen /> },
        { ...TOOLKIT.bookings, page: 'Bookings', screen: <BookingsScreen /> },
        { ...TOOLKIT.calendar, page: 'Calendar', screen: <CalendarScreen /> },
        { ...TOOLKIT.messages, page: 'Messages', screen: <MessagesScreen /> },
        { ...TOOLKIT.video, screen: <SessionScreen /> },
      ]}
    />
  </Section>
);
