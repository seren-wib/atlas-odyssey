# atlas-odyssey

A personal learning atlas. Put what you have learned on one map, level by level, and see how much you know and what is still left.

Entry for the CBNU CUVIC Vibe Coding Contest 2026 (individual).

## Idea

- The map has six levels: field, roadmap, part, section, subsection, item.
- Each item gets a level (1 heard of it, 2 can explain the concept, 3 knows the theory, 4 has built it), an in-progress flag, and evidence. Level 4 needs evidence.
- AI reads what you already left behind (commits, blog posts, class notes) and proposes records. Nothing is saved until you confirm it in the UI. The UI is the only write path.

## Status

Planning stage. The tech stack is decided in the design phase.

| Milestone | Date |
| --- | --- |
| Midterm submission (`v0.1.0`) | 2026-11-05 |
| Final submission: report and demo video (`v1.0.0`) | 2026-12-14 23:59 |
| Final presentation | 2026-12-18 14:00 |

## Documents

Stage documents (Korean) live in [docs/specs/](docs/specs/README.md) and decisions in [docs/adr/](docs/adr/README.md). The Google Docs below are the midterm submission, kept as a record:

- [Project plan](https://docs.google.com/document/d/1lll2AxfHmHHBZRtFRfMYYtid9FRQ2kFYV9SUEZVV5fM/edit)
- [Software requirements specification (SRS)](https://docs.google.com/document/d/1RQYpVqWbk7XJKu0W57umPALcRrRfOo6CGtz451S6G9w/edit)
- [AI workflow and environment setup](https://docs.google.com/document/d/1DjrHxBZoF-Qma_tbr7OwjDNDdvMdPM22vmWL9Az4IM4/edit)
- [Midterm presentation](https://docs.google.com/document/d/11s8aHM41KSukdJC7FghzL-TceXUq5imuaYaP3jNmP7o/edit)

## Contributing

Work runs issue → branch → pull request, one pull request at a time; [ADR-001](docs/adr/ADR-001-replace-flow-skills-with-global-workflow.md) explains why the old five-skill flow was retired. Branches, commits and merges follow [CONTRIBUTING.md](CONTRIBUTING.md). Contest rules are in [docs/competition-rules.md](docs/competition-rules.md).
