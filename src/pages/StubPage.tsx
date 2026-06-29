import { Doc } from '../components/content/Doc';
import { P, A } from '../components/content/Prose';
import { Admonition } from '../components/content/Admonition';
import { APP_ROOT } from '../lib/nav';

export function StubPage({ title }: { title: string }) {
  return (
    <Doc title={title} description="This page is part of the wiki structure and is not yet written.">
      <Admonition type="note" title="Placeholder">
        <P>
          Content for <strong>{title}</strong> has not been authored yet. Start from the{' '}
          <A href={APP_ROOT}>app overview</A> or add the missing markdown file under this app folder.
        </P>
      </Admonition>
    </Doc>
  );
}
