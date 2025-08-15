type HeaderTitleProps = {
  mainTitle: string;
};

const HeaderTitle = ({ mainTitle }: HeaderTitleProps) => {
  return (
    <div className="flex items-center w-full h-8 gap-1.5">
      <h1 className="text-2xl font-semibold leading-8 tracking-normal text-gray-900">
        {/* Instructional Offering */}
        {mainTitle}
      </h1>
    </div>
  );
};

export default HeaderTitle;
