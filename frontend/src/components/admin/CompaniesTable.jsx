import { Edit2, MoreHorizontal, Table } from 'lucide-react'
import React from 'react'
import { TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarImage } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

const CompaniesTable = () => {
  return (
    <div>
        <Table>
            <TableCaption>
                A list of your recent registered companies
            </TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Logo</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableCell><Avatar>
                    <AvatarImage src=""/></Avatar></TableCell>
                    <TableCell>Company name</TableCell>
                    <TableCell>24/09/2025</TableCell>
                    <TableCell className="text-right cursor-pointer">
                        <Popover>
                            <PopoverTrigger><MoreHorizontal/></PopoverTrigger>
                            <PopoverContent className="w-32">
                                <div className='flex items-center gap-2 w-fit cursor-pointer'>
                                    <Edit2 className='w-4'/>
                                    <span>Edit</span>
                                </div>

                            </PopoverContent>
                        </Popover>
                    </TableCell>
            </TableBody>
        </Table>
    </div>
  )
}

export default CompaniesTable