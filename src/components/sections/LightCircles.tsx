interface LightCirclesProps {
  circleStyles?: [React.CSSProperties?, React.CSSProperties?, React.CSSProperties?];
}

export default function LightCircles({ circleStyles }: LightCirclesProps) {
  return (
    <div className="light-circles">
      <div className="light-circles__circle light-circles__circle--1" style={circleStyles?.[0]} />
      <div className="light-circles__circle light-circles__circle--2" style={circleStyles?.[1]} />
      <div className="light-circles__circle light-circles__circle--3" style={circleStyles?.[2]} />
    </div>
  );
}
