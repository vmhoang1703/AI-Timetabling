import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CirclePlus } from "lucide-react";
import HeaderTitle from "@/components/atoms/HeaderTitle";
import Filter from "@/components/organisms/Filter";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const InstructionalOfferings: FC = () => {
  const headCellStyle = "h-fit px-4 py-3 bg-white border-t border-b border-zinc-200";

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex justify-between items-center w-full h-fit gap-4">
        <HeaderTitle mainTitle="Instructional Offering" />
        <div className="flex items-center gap-4">
          <Button className="w-fit h-9 bg-white border border-zinc-200 rounded-md px-4 py-2 flex items-center gap-2">
            <span className="font-medium text-sm leading-5 text-zinc-950 tracking-normal">
              Export
            </span>
          </Button>
          <Button className="w-fit h-9 bg-white border border-zinc-200 rounded-md px-4 py-2 flex items-center gap-2">
            <span className="font-medium text-sm leading-5 text-zinc-950 tracking-normal">
              Worksheet PDF
            </span>
          </Button>
          <Button className="w-fit h-9 bg-zinc-900 rounded-md px-4 py-2 flex items-center gap-2">
            <CirclePlus className="w-4 h-4 text-white" strokeWidth={2} />
            <span className="font-medium text-sm leading-5 tracking-normal text-white">
              Add New
            </span>
          </Button>
        </div>
      </div>
      {/* Tab course */}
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
          <div className="flex flex-col gap-4">
            <Filter />
            <div className="w-fit h-fit bg-white border border-zinc-200 rounded-md overflow-auto">
              <Table className="w-full table-fixed border-collapse">
                <TableHeader>
                  <TableRow>
                    <TableHead className={`w-[41.78px] ${headCellStyle}`}></TableHead>
                    <TableHead className={`w-[200px] ${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Subject
                      </span>
                    </TableHead>
                    <TableHead className={`${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Subject Number
                      </span>
                    </TableHead>
                    <TableHead className={`${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Enrollment
                      </span>
                    </TableHead>
                    <TableHead className={`${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Projected Demand
                      </span>
                    </TableHead>
                    <TableHead className={`${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Limit
                      </span>
                    </TableHead>
                    <TableHead className={` ${headCellStyle}`}>
                      <span className="font-medium text-sm leading-5 text-zinc-500 tracking-normal">
                        Description
                      </span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
              </Table>
            </div>
          </div>
        </TabsContent>
        {/* <TabsContent value="Not Offered Course">
          <div className="flex flex-col gap-4">
            <Filter />
            NOT OFFERED COURSE TABLE
          </div>
        </TabsContent> */}
      </Tabs>
    </div>
  );
};

export default InstructionalOfferings;
