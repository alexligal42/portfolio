// Re-runs on every page change, giving each page a soft fade-in.
export default function Template({ children }) {
  return <div className="page">{children}</div>
}
