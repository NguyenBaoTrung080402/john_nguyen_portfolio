import { CreatorView } from "@/src/creator/CreatorView";

export const metadata = {
  title: "Nguyễn Bảo Trung — Content Creator & Video Editor",
  description: "Portfolio sáng tạo nội dung của Nguyễn Bảo Trung tại Đà Nẵng: kịch bản, quay dựng video ngắn, social content và AI.",
};

const CreatorPage: ICreatorPageComponent<ICreatorPageProps> = (props) => {
  void props;
  return <CreatorView />;
};

export default CreatorPage;
