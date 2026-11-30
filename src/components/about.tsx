import { Abbreviate } from "@/components/abbreviate";
import { TextLink } from "@/components/text-link";
import { GITHUB_REPO, ID } from "@/constants";
import { heading } from "@/content/copy";
import { source } from "@/content/sources";

export function About() {
  return (
    <section
      className="wrapper contain-layout"
      aria-labelledby={ID.about}
    >
      <div className="flex flex-col md:px-12 gap-6">
        <h2
          id={ID.about}
          className="sr-only"
        >
          {heading.about}
        </h2>
        <p className="type-copy">
          Black Metal and other extreme music genres have produced some of the most creative and
          boundary-pushing art in modern music. Unfortunately, large parts of these scenes have also
          provided space for fascist, racist, and other oppressive ideologies. For many listeners,
          it can be difficult to discern bands that we would label "sketch".
        </p>
        <p className="type-copy">
          These are featured artists and bands that can be found on the platforms {source.s8n.name}{" "}
          and {source.abmn.name}. Well, at least the artists I could &ldquo;recover&rdquo; from the
          Satan Not Hatin' website since it's been down for a while, unfortunately. Other artists
          included have identified or allied with antifascism in some way. This project exists to
          help discover extreme music without the hate, discrimination, and oppression.
        </p>
        <aside>
          <p className="type-copy">
            <dfn>{source.s8n.name}</dfn> is a campaign operated by Global Order of Satan to promote
            metal, alt, punk, industrial, neofolk, and goth artists, organizations, and venues that
            reject hate, discrimination, and far-right influences.
          </p>
          <p>
            <TextLink href={source.s8n.url}>s8nnoth8n on Instagram</TextLink>
          </p>
        </aside>
        <aside>
          <p className="type-copy">
            <dfn>{source.abmn.name}</dfn> is an online platform and anti-authoritarian community
            that opposes racism, sexism, homophobia, transphobia, ableism, and all forms of
            oppression within the extreme metal scene.
          </p>
          <p className="">
            <TextLink href={source.abmn.url}>
              <Abbreviate
                text={source.abmn.name}
                using={source.abmn.abbr}
                withSuffix=" on Facebook"
              />
            </TextLink>
          </p>
        </aside>
        <hr className="my-6" />
        <p className="type-copy">
          Note: I will be constantly adding artists (there are so many). Please bare with me. Feel
          free to open an issue on GitHub to request an artist to be added or if you’ve found a bug:{" "}
          <TextLink href={GITHUB_REPO}>here</TextLink>
        </p>
      </div>
    </section>
  );
}
