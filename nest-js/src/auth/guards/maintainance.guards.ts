import {
  Injectable,
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';

@Injectable()
export class MaintenanceGuard implements CanActivate {

  canActivate(
    context: ExecutionContext,
  ): boolean {

    const maintenanceMode = false;

    if (maintenanceMode) {
      console.log('Application Under Maintenance');
      return false;
    }

    console.log('Access Granted');
    return true;
  }

}