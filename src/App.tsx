import {css} from '@emotion/react';
import styled from '@emotion/styled';
import {useMemo, useState} from 'react';

type Item = {
  id: string;
  label: string;
  count: number;
};

type Props = {
  items: Item[];
};

export function App({items}: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.count, 0),
    [items]
  );

  return (
    <Container as="section">
      <HeaderRow>
        <Text>Total: {total}</Text>
        <Button onClick={() => setSelectedId(null)}>Clear</Button>
      </HeaderRow>
      <Stack>
        {items.map(item => (
          <ItemRow
            key={item.id}
            item={item}
            selected={item.id === selectedId}
            onSelect={() => setSelectedId(item.id)}
          />
        ))}
      </Stack>
    </Container>
  );
}

function ItemRow({
  item,
  selected,
  onSelect,
}: {
  item: Item;
  selected: boolean;
  onSelect: () => void;
}) {
  const label = `${item.label} (${item.count})`;

  return (
    <Flex selected={selected}>
      <Link href={`/items/${item.id}`}>{label}</Link>
      <Button onClick={onSelect}>Select</Button>
    </Flex>
  );
}

const Container = styled(({as: Component = 'div', ...props}) => {
  return <Component {...props} />;
})`
  border: 1px solid ${p => p.theme.border};
  padding: 12px;
`;

const HeaderRow = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Stack = styled('div')`
  display: grid;
  gap: 8px;
`;

const Flex = styled('div')<{selected: boolean}>`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => (p.selected ? p.theme.purple100 : 'transparent')};
`;

const Text = styled('span')`
  font-weight: 600;
`;

const Button = styled('button')`
  ${p => css`
    color: ${p.theme.buttonText};
    background: ${p.theme.buttonBackground};
  `}
`;

const Link = styled('a')`
  color: ${p => p.theme.link};
`;
