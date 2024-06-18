# UI Library

This is a general UI library for React applications.

## Installation

### From npm (when published)

```bash
npm install @yohanneshl/ui-library
```

### From GitHub

```bash
npm install github:yohanneshl/ui-library
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@yohanneshl/ui-library": "github:yohanneshl/ui-library"
  }
}
```

## Usage

```tsx
import { Button, Card, Input } from '@yohanneshl/ui-library';
```

## Components

### Button

```tsx
import { Button } from '@yohanneshl/ui-library';

<Button>Button</Button>
```

### Card

```tsx
import { Card } from '@yohanneshl/ui-library';

<Card>
  <Card.Header>Header</Card.Header>
  <Card.Content>Content</Card.Content>
  <Card.Footer>Footer</Card.Footer>
</Card>
```

### Input

```tsx
import { Input } from '@yohanneshl/ui-library';

<Input placeholder="Input" />
```

## License

MIT