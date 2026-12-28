# Specification

Obey the language rules and the diagram rules in gm-requirements. Replace each example with your own content. Delete the guidance lines of this template in the document. A guidance line tells you what to write. Delete this paragraph.

## Objective

## Non-goals

## Glossary

Define each technical term one time. Give each term one meaning.

| Term | Meaning |
|---|---|
| order (example) | A request from a customer for one or more products |

## Requirements and acceptance criteria

Use stable IDs and verifiable outcomes.

## Flows and states

Example of a flow: The service accepts a complete order. The service rejects an incomplete order. This diagram shows the decision.

```mermaid
flowchart TD
    A[Customer sends an order] --> B{Is the order complete?}
    B -->|Yes| C[Service accepts the order]
    B -->|No| D[Service rejects the order]
```

Example of states: A new order has the state Open. The service changes the state to Accepted or Rejected. This diagram shows the states of an order.

```mermaid
stateDiagram-v2
    [*] --> Open
    Open --> Accepted: order is complete
    Open --> Rejected: order is incomplete
    Accepted --> [*]
    Rejected --> [*]
```

## Constraints and decisions

## Approval

work-item.json records the approved files, their hashes, the approver and the date.
