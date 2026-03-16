"use client";

import { cloneElement } from "react";
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from "react-icon-cloud";
import { useEffect, useState } from "react";

const iconSlugs = [
  // Languages & Frameworks
  "javascript",
  "typescript",
  "nodedotjs",
  "nestjs",
  "express",
  "vuedotjs",
  "go",
  // Cloud & DevOps
  "amazonwebservices",
  "googlecloud",
  "kubernetes",
  "docker",
  "terraform",
  "gitlab",
  "githubactions",
  "linux",
  // Databases & Messaging
  "mongodb",
  "postgresql",
  "redis",
  "firebase",
  "rabbitmq",
  // AI/ML
  "openai",
];

const cloudOptions = {
  clickToFront: 500,
  depth: 1,
  imageScale: 2,
  initial: [0.1, -0.1] as [number, number],
  outlineColour: "#0000",
  reverse: true,
  tooltip: "native" as const,
  tooltipDelay: 0,
  wheelZoom: false,
  maxSpeed: 0.04,
  minSpeed: 0.02,
  imageMode: "both" as const,
  imagePosition: "top" as const,
  textColour: "#1a1a2e",
  textFont: "monospace",
  textHeight: 10,
  imagePadding: 4,
};

export function SkillCloud() {
  const [icons, setIcons] = useState<JSX.Element[]>();

  useEffect(() => {
    fetchSimpleIcons({ slugs: iconSlugs }).then((result) => {
      const rendered = Object.values(result.simpleIcons)
        .filter((icon) => icon.path && icon.title)
        .map((icon) => {
          const element = renderSimpleIcon({
            icon,
            size: 48,
            bgHex: "#f5f5f5",
            fallbackHex: "#1a1a2e",
            minContrastRatio: 1.2,
            aProps: {
              style: { cursor: "default" },
            },
          });

          return cloneElement(
            element,
            { key: icon.slug },
            ...(Array.isArray(element.props.children)
              ? element.props.children
              : [element.props.children]),
            icon.title,
          );
        });
      setIcons(rendered);
    });
  }, []);

  return (
    <div className="flex items-center justify-center">
      <Cloud
        id="skill-cloud"
        options={cloudOptions}
        containerProps={{
          style: { width: "100%", maxWidth: 500 },
        }}
      >
        {icons ?? [<a key="loading">Loading...</a>]}
      </Cloud>
    </div>
  );
}
