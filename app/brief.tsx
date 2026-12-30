import config from "./brief-config.json";

const publication = config.publicationUrl.trim().replace(/\/$/, "");
if (publication && !/^https:\/\/[a-z0-9-]+\.substack\.com$/.test(publication)) {
  throw new Error("The EDEN Brief publicationUrl must be an HTTPS Substack publication origin");
}

export function BriefTeaser() {
  return (
    <section className="light">
      <div className="wrap pad split briefteaser">
        <div>
          <div className="eyebrow">EDEN's editorial publication</div>
          <h2>The EDEN Brief</h2>
          <p>Evidence-based perspectives on sustainable energy, climate action and a just transition in Nigeria and across Africa.</p>
        </div>
        <div className="briefactions">
          <a className="btn green" href="/newsletter/">Discover The EDEN Brief</a>
          {publication && <a className="btn borderbtn" href={publication + "/archive"}>Read the latest editions</a>}
        </div>
      </div>
    </section>
  );
}

export function Brief() {
  return (
    <>
      <section className="split briefintro">
        <div>
          <div className="eyebrow">Research · Policy · Action</div>
          <h2>Evidence for a sustainable future</h2>
          <p>The EDEN Brief is the official publication of EDEN Initiative for Sustainable Development. We connect research and policy developments to practical action on SDG 7 and SDG 13.</p>
          <p>Our planned editions focus on Nigeria and Africa, drawing on relevant global evidence.</p>
          {publication && <div className="briefactions"><a className="btn green" href={publication + "/subscribe"}>Subscribe free on Substack</a><a className="btn borderbtn" href={publication + "/archive"}>Browse the archive</a></div>}
        </div>
        <div className="briefsignup">
          {publication ? (
            <>
              <h3>Get The EDEN Brief in your inbox</h3>
              <iframe className="briefembed" title="Subscribe to The EDEN Brief on Substack" src={publication + "/embed"} loading="lazy" width="480" height="320" referrerPolicy="strict-origin-when-cross-origin" />
              <p>Subscriptions are managed by Substack. <a className="uline" href={publication + "/subscribe"}>Open the signup page directly</a> if the embedded form does not load.</p>
            </>
          ) : (
            <>
              <h3>Coming soon</h3>
              <p>The EDEN Brief is being prepared for launch. The subscription form and edition archive will appear here when the official publication is ready.</p>
            </>
          )}
        </div>
      </section>
      <section className="pair">
        <div><div className="eyebrow">Mondays</div><h2>Policy Brief</h2><p>Energy and climate policy decisions in Nigeria, implementation milestones, and their implications for advocacy and a just transition.</p></div>
        <div><div className="eyebrow">Fridays</div><h2>Research Digest</h2><p>New studies and reports on clean energy access, decarbonisation, net zero and equitable development, with source links and practical insights.</p></div>
      </section>
    </>
  );
}
