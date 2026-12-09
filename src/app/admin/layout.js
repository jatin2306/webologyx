export const metadata = {
  title: "Blog Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return <div className="wx-admin-shell">{children}</div>;
}
