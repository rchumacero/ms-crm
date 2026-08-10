import {
  Body,
  Controller,
  Post,
  Headers,
  UsePipes,
  ValidationPipe,
} from "@nestjs/common";
import { StateTransitionService } from "../../../app/services/shared/state-transition.service";
import { TransitionRequest } from "../../../shared/state-machine/state-machine.interfaces";

@Controller("state-machine")
export class StateTransitionController {
  constructor(private readonly transitionService: StateTransitionService) {}

  @Post("transition")
  async transition(
    @Body() request: TransitionRequest,
    @Headers("x-user-id") userId?: string,
  ) {
    try {
      const result = await this.transitionService.transition(request, userId);
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
      };
    }
  }
}
