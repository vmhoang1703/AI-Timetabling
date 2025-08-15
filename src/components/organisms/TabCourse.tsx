import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
//import Filter from "./Filter";

const TabCourse = () => {
  return (
    <Tabs defaultValue="Offered Course" className="flex flex-col gap-6">
      <TabsList className="w-[400px] max-w-full h-fit rounded-lg p-1 bg-zinc-100">
        <TabsTrigger
          value="Offered Course"
          className="w-full h-7 rounded-sm data-[state=active]:rounded-md gap-2.5 py-1 px-3 data-[state=active]:bg-white data-[state=inactive]:bg-zinc-100">
          Offered Course
        </TabsTrigger>
        <TabsTrigger
          value="Not Offered Course"
          className="w-full h-7 rounded-sm data-[state=active]:rounded-md gap-2.5 py-1 px-3 data-[state=active]:bg-white data-[state=inactive]:bg-zinc-100">
          Not Offered Course
        </TabsTrigger>
      </TabsList>
      <TabsContent value="Offered Course">
        <div className="flex flex-col gap-4">OFFERED COURSE TABLE</div>
      </TabsContent>
      <TabsContent value="Not Offered Course">
        <div className="flex flex-col gap-4">NOT OFFERED COURSE TABLE</div>
      </TabsContent>
    </Tabs>
  );
};

export default TabCourse;
