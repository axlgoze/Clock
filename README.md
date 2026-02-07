# Futuristic Digital Clock

---

[Digital Clock ⌚](https://axlgoze.github.io/Clock/)

This project is a visually appealing digital clock that displays the current time in a futuristic design. It solves the problem of creating a simple yet elegant time display for modern web applications. The clock updates every second and is styled to fit a sci-fi aesthetic.

**Tech Stack:**
- **Languages:** JavaScript, HTML, CSS

---

## Visual Flow Map (Architecture)

```mermaid
graph TD
    A[HTML Entry Point] --> B[CSS Styling]
    A --> C[JavaScript Logic]
    C --> D[Clock Class]
    D --> E[Time Formatting]
    D --> F[DOM Manipulation]
    F --> G[Dynamic Time Display]
```

---

## Core Components

| File/Class      | Primary Responsibility       | Key Inputs/Outputs               |
|-----------------|------------------------------|-----------------------------------|
| **index.html**  | Structure of the clock UI    | Inputs: None, Outputs: DOM nodes |
| **style.css**   | Styling the clock            | Inputs: None, Outputs: Visual UI |
| **Clock (main.js)** | Encapsulates clock logic   | Inputs: Date object, Outputs: Time display |

---

## Installation & Usage

### Installation
1. Clone the repository to your local machine.
   ```bash
   git clone <repository-url>
   ```
2. Open the `index.html` file in your browser.

### Usage
The clock will automatically start displaying the current time upon opening the `index.html` file in any modern browser.

---

### Design
- **Separation of Concerns:** HTML, CSS, and JavaScript are separated for clarity and maintainability.
- **Encapsulation:** The clock logic is encapsulated in a `Clock` class for better modularity and error handling.
- **Minimal Dependencies:** No external libraries or frameworks are used to keep the project lightweight.
- **Accessibility:** High contrast colors and large fonts ensure readability.

### Roadmap
- [ ] Add support for 12-hour format.
- [ ] Include a toggle for light/dark themes.
- [ ] Optimize for mobile responsiveness.
- [ ] Add animations for smoother transitions.
- [ ] Implement localization for different time zones.

---

## Contribution & Testing

### How to Contribute
We welcome contributions that prioritize **Clean Code** and **Readability**. To contribute:
1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Submit a pull request with a clear description of your changes.

### Testing
Currently, there are no automated tests. To manually test:
1. Open the `index.html` file in your browser.
2. Verify that the time updates every second and displays correctly.
3. Check for proper error handling (e.g., missing DOM elements).

### About me

[linkedin](https://www.linkedin.com/in/axel-reyes-wd/)

---