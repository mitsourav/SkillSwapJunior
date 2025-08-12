import React from 'react';

export function Tabs({ value, onValueChange, children }) {
  return <div>{React.Children.map(children, child => React.cloneElement(child, { value, onValueChange }))}</div>;
}

export function TabsList({ children }) {
  return <div className="flex space-x-2">{children}</div>;
}

export function TabsTrigger({ value: triggerValue, onValueChange, value, children }) {
  return (
    <button
      className={\`px-4 py-2 border rounded \${value === triggerValue ? 'bg-blue-100' : ''}\`}
      onClick={() => onValueChange(triggerValue)}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, ...props }) {
  return props.value === value ? <div>{children}</div> : null;
}