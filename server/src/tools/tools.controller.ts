import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateToolDto } from './create-tool.dto.js';
import { ToolsService } from './tools.service.js';

@Controller('tools')
export class ToolsController {
  constructor(private readonly tools: ToolsService) {}

  @Get()
  findAll() {
    return this.tools.findAll();
  }

  @Post()
  create(@Body() dto: CreateToolDto) {
    return this.tools.create(dto);
  }
}
