import List from "../../components/List";
import Job from "./Job";
import Link from "../../components/Link";

export default function Jobs() {
  return (
    <>
      <Job
        company='VoxSmart Ltd'
        position='Senior Engineer'
        duration='Feb 2024 – Current'
        location='Fully remote, based in London'
        achievements={[
          'I was promoted to Senior Developer in Jun 2025, after an "Exceeds Expectations" review',
          "I was one of the core engineers who built our new communications surveillance UI from scratch",
          "I led how we approach frontend testing, set up our E2E testing structure, built lots of utilities to make component and E2E tests simpler to write, and deflaked a lot of our E2E tests as they grew",
          "I switched between two teams four times in the last year to help out where I was needed, across frontend and backend",
        ]}
        exampleTasks={[
          "Found a few timezone bugs where we were sending the wrong dates to our APIs, so I audited the whole app and turned up 10+. To fix them all, I centralised our date handling, converted dates to UTC strings at the boundaries and used branded types to tell the different date string formats apart",
          "Added image, video and document support to our WhatsApp template messages with Twilio, and made messages sent outside WhatsApp's 24-hour window fall back to a template instead of failing",
          "Tracked down why WhatsApp media kept failing to download. Twilio was adding extra query params to our signed S3 URLs, which broke the signature. I proved it to them with logs, then worked around it by encoding the file path into the URL instead",
          "Swapped an auth token that was exposed on the frontend for HMAC-signed onboarding links, and added signature checks to our Twilio webhooks",
          "Rolled out a breaking event contract change in stages, so the services could deploy in any order",
          "Led on a feature that syncs a client's users from a CSV they drop over SFTP. A scheduled job kicks off the sync over NATS, and another service validates the CSV from S3 and adds or updates the users",
          "Fixed the UI freezing for up to 5 seconds for clients with lots of data, mainly by swapping an expensive deep comparison for a key lookup and memoising the heavy parts",
          "Helped migrate our legacy platform from AngularJS to React, including moving the login and 2FA pages from static server-rendered pages to React",
          "Reworked how AI agents get context in our main frontend repo: audited our AGENTS.md, cut it from about 680 lines to 180, and moved the rest into folder-level files and path-scoped rules that only load when an agent works on matching code",
        ]}
        techStack={[
          "React & TypeScript",
          "Node & ExpressJS",
          "Microservices",
          "Micro-frontends",
          "Event-driven (NATS, SQS)",
          "AWS (S3, SQS, SNS)",
          "Docker",
          "PostgreSQL",
          "OIDC (Zitadel)",
          "Twilio",
          "Tanstack Query",
          "Tailwind & shadcn",
          "Vite & Vitest",
          "Playwright",
          "React Testing Library",
          "Mock Service Worker",
          "Storybook",
          "GitHub Actions",
          "Datadog",
          "Claude Code",
        ]}
        softSkills={[
          "Thoughtful code reviews",
          "Feature spikes",
          "Mentoring",
          "Cross-team standards",
        ]}
      >
        <p>
          <Link href='https://www.voxsmart.com/' target='_blank'>
            VoxSmart
          </Link>{" "}
          provides financial trade compliance monitoring. I work across the
          stack, mainly on our communications surveillance product and the
          backend for WhatsApp Business capture.
        </p>
      </Job>
      <Job
        showHrOnPrint
        company='Fika Community Ltd'
        position='Senior Software Engineer'
        duration='May 2021 – Feb 2024'
        location='Fully remote, based in London'
        achievements={[
          "Promoted to Senior Software Engineer after a year",
          "Lead on several features and took ownership of deploys and releases",
          "Introduced and became the go-to source of knowledge for Playwright E2E testing across the engineering team",
          "Continuously reduced technical debt by refactoring and retiring various legacy features",
          "De-flaked lots of long running flaky E2E and integration tests, some due to subtle race conditions",
        ]}
        exampleTasks={[
          <>
            Did a spike for implementing enterprise SSO and documented findings
            - see{" "}
            <Link
              href='https://drive.google.com/file/d/11Wz9w-vXjOY-PlyNXQQ9HuLU5t3fsb76/view?usp=sharing'
              target='_blank'
            >
              SSO Spike.pdf
            </Link>
          </>,
          "Specced out the db architecture for adding the concept of teams and team-stats for our users",
          "Converted our backend from Common JS to ESM to remove build step and speed up the testing feedback-loop",
          "Wrote various scripts to compile data to spreadsheets",
          <>
            Built data charts using VictoryCharts
            <List
              items={[
                <Link
                  href='https://drive.google.com/file/d/1cgIUo-5rBYPXlN1kyjkI4OFAi1-oZB4P/view?usp=sharing'
                  target='_blank'
                  key='mfq'
                >
                  Mental Fitness quiz results chart
                </Link>,
                <Link
                  href='https://drive.google.com/file/d/1SE78Rkx5MmD7H2dw-z2ZVMaTA0SI31Hg/view?usp=sharing'
                  target='_blank'
                  key='engagement'
                >
                  Engagement over time chart
                </Link>,
              ]}
            />
          </>,
          "Developed new features and robust, accessible UI components in React and React Native",
          "Aligned with the design team to ensure we have consistency between our design system and component library in Figma and in code",
          "Wrote NodeJS apis, implemented pubsub events and scheduled jobs with Firebase & GCP",
          "Wrote Firestore data migrations",
          "Implemented push-notifications using React Native and Firebase Messaging",
          "Set up consistent linting and code formatting across all our projects",
        ]}
        techStack={[
          "React & Redux",
          "NextJS",
          "React Native",
          "NodeJS",
          "Firebase",
          "GCP",
          "Playwright",
          "Mocha",
          "Appium",
          "Detox",
          "Elasticsearch",
          "MUI",
          "Travis CI",
          "Contentful",
        ]}
        softSkills={[
          "Line management",
          "Mentoring",
          "Code reviews",
          "Feature spikes",
          "Presentations",
          "Pair programming",
          "Interviewing",
          "Agile",
        ]}
      >
        <p>
          Fika was a startup where we taught skills to avoid burnout and tried
          to improve peoples lives by increasing their effectiveness and
          resilience. I worked across the stack using JavaScript in our NextJS
          Web App, React Native based iOS & Android apps and NodeJS based
          Firebase backend.
        </p>
        <p> Unfortunately Fika was Liquidated in Feb 2024.</p>
      </Job>
      <Job
        showHrOnPrint
        company='Ingresso Group Ltd'
        position='Front-End Engineer'
        duration='March 2019 – May 2021'
        location='London'
        achievements={[
          "Learned and started contributing quickly even though it was a mostly unfamiliar tech-stack",
          "Reduced unaddressed technical debt by refactoring a lot of legacy AngularJS code and improving documentation",
          "Increased test coverage for untested parts of the application",
          "Surfaced and fixed a nasty bug in the general error handling strategy that caused a lot of user-facing errors to go unnoticed",
        ]}
        exampleTasks={[
          "Worked out and implemented a strategy to modularise Selenium tests for easy re-use so that you can compose tests bundles out of existing tests",
          "Implemented Stripe Card integration to support SCA-2 ",
          "Implemented dynamic pricing for ticket insurance depending on total ticket prices",
          "Developed new features and robust UI components in React and AngularJS",
          <>
            Designed and created{" "}
            <Link
              href='https://user-images.githubusercontent.com/13498291/57140095-dbbf5f80-6dae-11e9-970a-923e819a8eca.png'
              target='_blank'
            >
              mock-ups
            </Link>{" "}
            (left side) for Special Offer and other info indicators for our
            event calendar.
          </>,
        ]}
        techStack={[
          "React & Redux",
          "AngularJS",
          "Jest",
          "Jasmine",
          "Enzyme",
          "React Testing Library",
          "Selenium",
          "NodeJS",
          "Less",
          "Python & Pytest",
          "Django",
        ]}
      >
        <p>
          I worked mainly on the Front-End of our White-label product for
          selling event and theatre tickets. We ran the White-label under our
          own{" "}
          <Link href='https://www.fromtheboxoffice.com/' target='_blank'>
            From The Box Office
          </Link>{" "}
          brand where we sold directly to an average of about 500,000 unique
          monthly visitors.
        </p>
        <p>
          We also had clients who used our product (or parts thereof) under
          their brands. For example,{" "}
          <Link
            href='https://theatre.ticketmaster.co.uk/book/1F1W0-tina-the-tina-turner-musical/'
            target='_blank'
          >
            Ticketmaster
          </Link>{" "}
          who used our Booking App and Checkout for theatre shows.
        </p>
      </Job>
      <Job
        showHrOnPrint
        company='Ebit Technologies'
        position='Software Developer'
        duration={"Apr 2016 – Feb 2019"}
        location='Cape Town'
        achievements={[
          "Promoted from Junior to Intermediate after just over a year",
          'Received the "most improved developer" award in April 2017',
          "As Intermediate I oversaw and partly managed and helped guide the development of two Junior Developers",
        ]}
        exampleTasks={[
          "Built a component library with Vue for our main app",
          "Updated codebase from Vue 1 to Vue 2 and Vuex 1 to Vuex 3",
          "Rebuilt Web Sockets from scratch using Node for real-time communication between agents",
          "Implemented a large redesign on an app-wide level",
          "Conducted code reviews for Juniors",
          <>
            Designed and implemented a{" "}
            <Link
              href='https://drive.google.com/open?id=1-cA2iYg0FC9HHma9PgHykmBVjRCMY9qj'
              target='_blank'
            >
              Transaction Status component
            </Link>
          </>,
        ]}
        techStack={[
          "VueJS",
          "Laravel (PHP)",
          "JavaScript (ES5, ES6)",
          "HTML, CSS & Stylus",
          "NodeJS",
          "SQL Server",
          "Git",
          "Linux (Ubuntu)",
          "Redis",
          "Docker",
          "Electron",
          "Nginx",
          "Web Sockets",
        ]}
      >
        <p>
          At Ebit, we developed web applications and also one mobile app. Our
          main application was call-centre dialling software for debt collection
          on behalf of companies and also the South African government tax
          service.
        </p>
      </Job>
      <Job
        showHrOnPrint
        company='Admakers International'
        position='Web Developer'
        duration='September 2015 – March 2016'
        location='Cape Town'
        techStack={["Wordpress", "Photoshop"]}
        exampleTasks={[
          "I was part of a small web team building and maintaining Wordpress websites and converting designs to HTML emails",
        ]}
      />
    </>
  );
}
