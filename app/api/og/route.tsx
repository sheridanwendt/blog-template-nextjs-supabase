import { ImageResponse } from "next/og";

// const domain = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
const domain = `https://advantage-ai-chi.vercel.app`;

const generalOg = ({
  headline,
  subheadline,
}: {
  headline: string | null;
  subheadline: string | null;
}) => {
  return new ImageResponse(
    (
      <div
        style={{
          backgroundImage: `url(${domain}/dynamic-og.png)`,
          backgroundSize: "1200px 630px",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          fontSize: 50,
          color: "white",
          background: "white",
          width: "100%",
          height: "100%",
          padding: "50px 200px",
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span style={{ fontSize: 16, marginBottom: 10 }}>
          {subheadline && subheadline.length > 100
            ? subheadline?.slice(0, 97) + "..."
            : subheadline}
        </span>
        <span>
          {headline && headline.length > 100
            ? headline.slice(0, 97) + "..."
            : headline}
        </span>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
};
const blogsOg = ({
  headline,
  subheadline,
}: {
  headline: string | null;
  subheadline: string | null;
}) => {
  return new ImageResponse(
    (
      <div
        style={{
          backgroundImage: `url(${domain}/dynamic-og.png)`,
          backgroundSize: "1200px 630px",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          fontSize: 50,
          color: "white",
          background: "white",
          width: "100%",
          height: "100%",
          padding: "50px 200px",
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span style={{ fontSize: 16, marginBottom: 10 }}>{subheadline}</span>
        <span>
          {headline && headline.length > 50
            ? headline.slice(0, 50) + "..."
            : headline}
        </span>
        <span style={{ fontSize: 16, marginTop: 10 }}>Blogs</span>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const headline = searchParams.get("headline");
  const subheadline = searchParams.get("subheadline");

  const type = searchParams.get("type");

  if (!type) {
    return generalOg({
      headline: headline,
      subheadline: subheadline,
    });
  }

  if (type === "blogs") {
    return blogsOg({
      headline: headline,
      subheadline: subheadline,
    });
  }
}
