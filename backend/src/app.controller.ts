import { randomUUID } from 'node:crypto';
import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateItemDto } from './create-item.dto';

interface Item {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
}

// In-memory store — resets on restart and is not shared across instances.
const items: Item[] = [
  {
    id: randomUUID(),
    name: 'Item 1',
    description: 'This is item 1',
    createdAt: new Date(),
  },
  {
    id: randomUUID(),
    name: 'Item 2',
    description: 'This is item 2',
    createdAt: new Date(),
  },
];

@Controller()
export class AppController {
  @Get('api/items')
  getItems(): Item[] {
    return items;
  }

  @Post('api/items')
  createItem(@Body() dto: CreateItemDto): Item {
    const newItem: Item = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      createdAt: new Date(),
    };
    items.push(newItem);
    return newItem;
  }
}
