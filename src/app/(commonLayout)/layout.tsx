import PublicNavbar from "@/components/shared/PublicNavebar";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <PublicNavbar />
      {children}
    </div>
  );
};

export default layout;
