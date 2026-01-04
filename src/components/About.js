import React from "react";

const About = () => {

    return (
        <div className="About">
            <div className="About-box">
                <h3 style={{ paddingRight: "20vw" }}>About Me!</h3>
                {/* <p>Full-Stack Developer with hands-on experience in building scalable, user-focused applications for urban governance platforms. Led the development of critical citizen and employee-facing modules like e-Waste Management and Street Vending, including advanced features like time-slot selection, dynamic payment handling, and workflow inboxes. Designed a certificate verification feature to help users validate public records securely, with CAPTCHA protection. Played a major role in backend enhancements, including dynamic configuration loading and refactoring legacy systems to support new architecture. Contributed to platform-wide upgrades by integrating centralized API documentation and ensuring compatibility during version migrations. Supported peer developers with code reviews, troubleshooting, and mentoring. Also actively contributed to tech documentation and event operations under the National Urban Digital Mission (NUDM), demonstrating strong ownership, cross-functional collaboration, and a solution-driven mindset.</p> */}

                <p className="intro" >
                    Full-Stack Developer with experience building scalable, secure, and user-centric web applications, contributing across the full product lifecycle from design to deployment.</p>

                <ul>
                    <li>
                        Built and maintained <strong>high-traffic, production-grade web applications </strong> used by large user bases, focusing on reliability, performance, and usability.
                    </li>
                    <li>
                        Developed <strong> end-to-end features </strong> across frontend and backend, including scheduling systems, workflow management, secure form handling, and dynamic payment integrations.
                    </li>
                    <li>
                        Designed and implemented <strong> secure verification systems </strong> with bot protection (reCaptcha by google) and validation logic to ensure data integrity and prevent misuse.
                    </li>
                    <li>
                        Led <strong> backend improvements and system refactoring,</strong> modernizing legacy codebases to support new architectures and improve long-term maintainability.
                    </li>
                    <li>
                        Implemented <strong> configuration-driven functionality</strong>, enabling faster feature rollout and reducing hard-coded dependencies across services.
                    </li>
                    <li>
                        Collaborated on <strong> platform-wide upgrades and API standardization </strong>, ensuring backward compatibility and smooth version migrations
                    </li>
                    <li>
                        Actively participated in <strong> code reviews, debugging, and production issue resolution,</strong> improving overall code quality and team velocity.
                    </li>
                    <li>
                        Worked closely with cross-functional teams (developers, QA, operations, stakeholders) to deliver features with clear ownership and accountability.
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default About;