import { Injectable } from '@nestjs/common';
import type { CreateToolDto } from './create-tool.dto.js';

type Tool = CreateToolDto & { id: number };

@Injectable()
export class ToolsService {
  private readonly tools: Tool[] = [];
  private nextId = 1;

  findAll(): Tool[] {
    return this.tools;
  }

  create(dto: CreateToolDto): Tool {
    const tool = { ...dto, id: this.nextId++ };
    this.tools.push(tool);
    return tool;
  }
}
