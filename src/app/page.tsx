import { CertificateGallery } from "@/components/certificate-gallery";
import { CustomCard } from "@/components/custom-card";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import Float from "@/components/fancy/blocks/float";
import { ProjectsBrowser } from "@/components/projects-browser";
import { ResumeCard } from "@/components/resume-card";
import { SectionHeader } from "@/components/section-header";
import { ContributionCard } from "@/components/contribution-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DATA } from "@/data/resume";
import { getCachedContributions } from "@/lib/get-cached-contributions";
import { Download } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;
const GITHUB_USERNAME = "ArjunCodess";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

function formatPeriod(start: string, end?: string) {
  if (!end || end === start) {
    return start;
  }

  return `${start} - ${end}`;
}

export default function Page() {
  const contributions = getCachedContributions(GITHUB_USERNAME);

  return (
    <main className="flex flex-col min-h-[100dvh] z-10 space-y-10">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}. 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Float>
                <Avatar className="size-28 border">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                  <AvatarFallback>{DATA.initials}</AvatarFallback>
                </Avatar>
              </Float>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            <Markdown
              components={{
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-600 dark:text-blue-400 underline"
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {DATA.summary}
            </Markdown>
          </div>
        </BlurFade>
      </section>
      <section id="github-contributions">
        <Suspense fallback={<GitHubContributionsFallback />}>
          <BlurFade delay={BLUR_FADE_DELAY * 4.25}>
            <GitHubContributions
              contributions={contributions}
              githubProfileUrl={GITHUB_PROFILE_URL}
            />
          </BlurFade>
        </Suspense>
      </section>
      <section id="resume">
        <BlurFade delay={BLUR_FADE_DELAY * 4.5}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Resume</h2>
            <Button asChild size="sm" variant="outline">
              <a href="/resume/resume.pdf" download>
                <Download className="size-4" />
                Download
              </a>
            </Button>
          </div>
        </BlurFade>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="space-y-3">
            {DATA.skillGroups.map((group, groupId) => (
              <BlurFade
                key={group.title}
                delay={BLUR_FADE_DELAY * 10 + groupId * 0.05}
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold">{group.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                logoClassName={
                  "logoClassName" in work ? work.logoClassName : undefined
                }
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                badges={work.badges}
                period={
                  work.start
                    ? formatPeriod(work.start, work.end ?? "Present")
                    : work.end
                }
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={formatPeriod(education.start, education.end)}
                description={education.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="accepted-papers">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 8.5}>
            <h2 className="text-xl font-bold">Accepted papers</h2>
          </BlurFade>
          {DATA.acceptedPapers.map((paper, id) => (
            <BlurFade
              key={paper.title}
              delay={BLUR_FADE_DELAY * 9 + id * 0.05}
            >
              <Card className="p-4">
                <div className="flex flex-col gap-y-1 gap-x-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-sm font-semibold leading-snug">
                    <a
                      href={paper.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {paper.title}
                    </a>
                  </h3>
                  <time className="shrink-0 text-xs tabular-nums text-muted-foreground sm:text-right">
                    {paper.dates}
                  </time>
                </div>
                <div className="prose mt-2 max-w-full text-pretty font-sans text-xs text-muted-foreground sm:text-sm dark:prose-invert">
                  <Markdown
                    components={{
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-blue-600 underline dark:text-blue-400"
                        >
                          {children}
                        </a>
                      ),
                    }}
                  >
                    {paper.description}
                  </Markdown>
                </div>
              </Card>
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="projects">
        <div className="space-y-8 w-full py-8">
          <SectionHeader
            badge="My Projects"
            title="Check out my latest work"
            description={
              <>
                I&apos;ve worked on a variety of projects, from research to web
                applications. Here are a few of my favorites. See the full
                archive on{" "}
                <Link
                  href="/projects"
                  className="font-semibold text-blue-600 underline dark:text-blue-400"
                >
                  /projects
                </Link>
                .
              </>
            }
            delay={BLUR_FADE_DELAY * 11}
          />
          <ProjectsBrowser featuredOnly />
        </div>
      </section>
      <section id="open-source">
        <div className="space-y-8 w-full py-8">
          <SectionHeader
            badge="Open Source"
            title="Contributing to the Community"
            description="Merged features and fixes for established open source projects."
            delay={BLUR_FADE_DELAY * 11.5}
          />
          <div className="max-w-[800px] mx-auto space-y-6">
            {(["major", "minor"] as const).map((type) => (
              <div key={type}>
                <BlurFade delay={BLUR_FADE_DELAY * 12}>
                  <h3 className="text-lg font-semibold mb-2">
                    {type === "major" ? "Major" : "Minor"}
                  </h3>
                </BlurFade>
                <div className="grid gap-1.5">
                  {DATA.openSourceContributions
                    .filter((contribution) => contribution.type === type)
                    .map((contribution, id) => (
                      <BlurFade
                        key={contribution.href}
                        delay={BLUR_FADE_DELAY * 12.5 + id * 0.05}
                      >
                        <ContributionCard
                          title={contribution.title}
                          description={contribution.description}
                          href={contribution.href}
                          date={contribution.date}
                        />
                      </BlurFade>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="certifications">
        <div className="space-y-8 w-full py-8">
          <SectionHeader
            badge="Certifications"
            title="Self-Directed Learning"
            description="Programs, competitions, and coursework in neuroscience, climate advocacy, AI security, and computer science. Select a card to view its certificate."
            delay={BLUR_FADE_DELAY * 9}
          />
          <CertificateGallery />
        </div>
      </section>
      <section id="personalAchievements">
        <div className="space-y-8 w-full py-8">
          <SectionHeader
            badge="Personal Achievements"
            title="My Biggest Achievements"
            description="Throughout my journey, I've completed many personal feats. These achievements taught me the importance of dedication and creativity."
            delay={BLUR_FADE_DELAY * 13}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l pr-2">
              {DATA.personalAchievements.map((project, id) => (
                <BlurFade
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <CustomCard
                    title={project.title}
                    description={project.description}
                    dates={project.dates}
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      <section id="hobbiesInterests">
        <div className="space-y-8 w-full py-8">
          <SectionHeader
            badge="Hobbies & Interests"
            title="What I Enjoy"
            description="I enjoy reading, coding, writing, exploring music and creating it. These activities help me learn, create, and grow."
            delay={BLUR_FADE_DELAY * 13}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l pr-2">
              {DATA.hobbiesInterests.map((project, id) => (
                <BlurFade
                  key={project.title}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <CustomCard
                    title={project.title}
                    description={project.description}
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-8">
          <SectionHeader
            badge="Contact"
            title="Get in Touch"
            description="Have a project in mind or just want to say hi? I'm always open to discussing new opportunities."
            delay={BLUR_FADE_DELAY * 16}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 17}>
            <p className="text-muted-foreground text-sm md:text-base">
              Feel free to reach out via{" "}
              <Link
                href={DATA.contact.social.X.url}
                className="font-semibold text-blue-600 dark:text-blue-400 underline"
              >
                Twitter
              </Link>{" "}
              or{" "}
              <Link
                href={`mailto:${DATA.contact.email}`}
                className="font-semibold text-blue-600 dark:text-blue-400 underline"
              >
                email
              </Link>
              , either works!
            </p>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
