# Design diagrams (Mermaid source)

## Sequence diagram: switching language

```mermaid
sequenceDiagram
    actor Visitor
    participant Header as Header (language switcher)
    participant Router as Router
    participant Page as Page component
    participant Texts as Translations file
    Visitor->>Header: click "RU" on /kk/education
    Header->>Router: navigate to /ru/education
    Router->>Page: render Education page, lang = ru
    Page->>Texts: get ru texts
    Texts-->>Page: Russian strings
    Page-->>Visitor: Russian Education page (html lang="ru", new title)
```

## Component diagram

```mermaid
flowchart TD
    App[App + Router] --> Layout[SiteLayout]
    Layout --> Header[Header: logo, nav, LangSwitcher, ThemeToggle, Menu]
    Layout --> Footer[Footer]
    App --> Home[Home page]
    App --> Education[Education page]
    App --> Interests[Interests page]
    App --> Achievements[Achievements page]
    App --> Plans[Future plans page]
    App --> Contact[Contact page]
    Home --> Texts[(src/i18n/content.ts: kk/ru/en)]
    Education --> Texts
    Interests --> Texts
    Achievements --> Texts
    Plans --> Texts
    Contact --> Texts
    Header --> Texts
```
