
import { MermaidExample } from './types';

export const INITIAL_CODE = `graph TD
    A[Start] --> B{Is it AI?}
    B -- Yes --> C[Use Gemini]
    B -- No --> D[Use Mermaid]
    C --> E[Amazing Diagram]
    D --> E
    E --> F[End]`;

export const EXAMPLES: MermaidExample[] = [
  {
    name: 'Flowchart',
    icon: '📊',
    code: `graph TD
    A[Christmas] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D[Laptop]
    C -->|Two| E[iPhone]
    C -->|Three| F[Car]`
  },
  {
    name: 'Sequence Diagram',
    icon: '🔄',
    code: `sequenceDiagram
    Alice->>+John: Hello John, how are you?
    Alice->>+John: John, can you hear me?
    John-->>-Alice: Hi Alice, I can hear you!
    John-->>-Alice: I am good thanks!`
  },
  {
    name: 'Gantt Chart',
    icon: '📅',
    code: `gantt
    title A Gantt Diagram
    dateFormat  YYYY-MM-DD
    section Section
    A task           :a1, 2024-01-01, 30d
    Another task     :after a1  , 20d
    section Another
    Task in Another  :2024-01-12  , 12d
    another task      : 24d`
  },
  {
    name: 'Class Diagram',
    icon: '🏗️',
    code: `classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }`
  }
];
