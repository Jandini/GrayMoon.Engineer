# Design

Obey the language rules and the diagram rules in gm-requirements. Replace each example with your own content. Delete the guidance lines of this template in the document. A guidance line tells you what to write. Delete this paragraph.

## Glossary

Define each technical term that the glossary of spec.md does not have.

| Term | Meaning |
|---|---|
| order store (example) | The component that keeps the orders |

## Current architecture and evidence

## Alternatives and decision

## Repository boundaries and contracts

Example of boundaries: Only the order service uses the order store. This diagram shows the components and their repositories.

```mermaid
flowchart LR
    subgraph RepositoryA[Repository A]
        Page[Order page]
    end
    subgraph RepositoryB[Repository B]
        Service[Order service] --> Store[(Order store)]
    end
    Page --> Service
```

Example of calls: The order service saves the order before it answers the order page. This diagram shows the sequence of the calls.

```mermaid
sequenceDiagram
    participant Page as Order page
    participant Service as Order service
    participant Store as Order store
    Page->>Service: Send the order
    Service->>Store: Save the order
    Store-->>Service: Order number
    Service-->>Page: Order number
```

## Impact, failure modes and verification

## Documentation destinations

## Open assumptions
