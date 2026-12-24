import BrandHeader from "@/components/BrandHeader";
import { Flex } from "antd";

export default function HomePage() {
  return (
    <Flex justify="center" align="center" style={{ minHeight: "100vh" }}>
      <BrandHeader />
    </Flex>
  );
}
