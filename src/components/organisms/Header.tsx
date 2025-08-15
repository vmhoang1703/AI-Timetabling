// import HeaderAddNewButton from "../atoms/Header/HeaderAddNewButton";
// import HeaderAddConfigurationButton from "../atoms/Header/HeaderAddConfigurationButton";
// import HeaderExportButton from "../atoms/Header/HeaderExportButton";
// import HeaderWorksheetPDFButton from "../atoms/Header/HeaderWorksheetPDFButton";
// import HeaderLockInstructionalOfferingButton from "../atoms/Header/HeaderLockInstructionalOfferingButton";
import HeaderMainContent from "../atoms/Header/HeaderMainContent";

// import HeaderReturnButton from "../atoms/Header/HeaderReturnButton";

const Header = ({ headerTitle }: { headerTitle: string }) => {
  return (
    <div className="flex justify-between items-center w-full h-fit gap-4">
      {/* <HeaderReturnButton /> */}

      <HeaderMainContent mainContent={headerTitle} />

      <div className="flex items-center gap-4">
        {/* <HeaderExportButton />
        <HeaderAddConfigurationButton />
        <HeaderWorksheetPDFButton />
        <HeaderAddNewButton />
        <HeaderLockInstructionalOfferingButton /> */}
      </div>
    </div>
  );
};

export default Header;
