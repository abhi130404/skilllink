import React from "react";
import Icon from "../../assets/icons/Icon"; // adjust path if needed

const InstructorFooter = () => {
  const content = [
    {
      title: "SkillLink",
      description:
        "Connecting learners with expert tutors, engaging events, comprehensive courses, and hands-on workshops to unlock your potential.",
      icons: [
        { type: "facebook", navigate: "/facebook", isExternal: true },
            { type: "twitter", navigate: "/twiter", isExternal: true },
        { type: "instagram", navigate: "/instagram", isExternal: true },
        { type: "linkedin", navigate: "/linkedin", isExternal: true },

      ],
    },
    {
      title: "Quick Links",
      links: [
        { label: "Home", navigate: "/home" },
        { label: "Find Tutors", navigate: "/tutors" },
        { label: "Events", navigate: "/events" },
        { label: "Courses", navigate: "/courses" },
        { label: "Workshops", navigate: "/workshops" },
      ],
    },
    {
      title: "Categories",
      links: [
        { label: "Education", navigate: "/categories/education" },
        { label: "Technology", navigate: "/categories/technology" },
        { label: "Creative Arts", navigate: "/categories/creative-arts" },
        { label: "Sports & Fitness", navigate: "/categories/sports-fitness" },
      ],
    },
    {
      title: "Contact",
      contact: {
        email: "support@worldretailexchange.com",
        address: "Chimba, Mumbai, Maharashtra 400050",
      },
    },
  ];

    const bottomLinks = [
    { label: "Careers", navigate: "/careers" },
    { label: "Blog", navigate: "/blog" },
    { label: "Partners", navigate: "/partners" },
    { label: "Newsletter", navigate: "/newsletter" },
  ];

  return (
    <footer className="bg-black text-white py-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-5 text-center lg:text-left">
          {content.map((section, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center lg:items-start space-y-3"
            >
              <h2 className="text-[18px] font-semibold text-white">
                {section.title}
              </h2>

              {/* Description */}
              {section.description && (
                <p className="text-gray-400 leading-relaxed max-w-[280px]">
                  {section.description}
                </p>
              )}

              {/* Links */}
              {section.links && (
                <ul className="space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.navigate}
                        className="text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {/* Contact */}
              {section.contact && (
                <div className="text-gray-400 space-y-2">
                  <p className="hover:text-white transition-colors duration-200">
                    {section.contact.email}
                  </p>
                  <p>{section.contact.address}</p>
                </div>
              )}

              {/* Social Icons */}
              {section.icons && section.icons.length > 0 && (
                <div className="flex space-x-4 pt-2">
                  {section.icons.map((icon, i) => (
                    <a
                      key={i}
                      href={icon.navigate}
                      target={icon.isExternal ? "_blank" : "_self"}
                      rel={icon.isExternal ? "noopener noreferrer" : ""}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      <span className="w-7 h-7 flex items-center justify-center">
                        <Icon type={icon.type} />
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      <div className="border-t border-gray-700 mt-10 pt-5 flex flex-col lg:flex-row justify-between items-center px-5 text-gray-400">
          <div className="mb-3 lg:mb-0 text-center lg:text-left">
            © {new Date().getFullYear()} SkillLink. All rights reserved.
          </div>

          <div className="flex flex-wrap justify-center lg:justify-end space-x-5 text-gray-400">
            {bottomLinks.map((link, i) => (
              <a
                key={i}
                href={link.navigate}
                className="hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default InstructorFooter;
