import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AudioComponent } from './audio/audio.component';
import { DanceFloorComponent } from './dance-floor/dance-floor.component';
import { DancerComponent } from './dancer/dancer.component';

import { FormsModule } from '@angular/forms';
// HttpClientModule deprecated in Angular 17+. Replace with porvideHtpClient
import { provideHttpClient } from '@angular/common/http';
import { FriendsComponent } from './friends/friends.component';
import { AudioListComponent } from './audio/audio-list/audio-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { StarsComponent } from './stars/stars.component';
import { ChatComponent } from './toolbar/chat/chat.component';
import { AudioControlsComponent } from './audio/audio-controls/audio-controls.component';
import { CommonModule } from '@angular/common';
import { ToastrModule } from 'ngx-toastr';
import { SettingsComponent } from './toolbar/settings/settings.component';
import { ColorPickerDirective } from 'ngx-color-picker';


//firebase

import { environment } from '../environments/environment';
import { provideFirebaseApp, initializeApp } from "@angular/fire/app";
// TODO: import from angular/fire/firestore
import { provideAuth, getAuth } from "@angular/fire/auth";
import { LoginComponent } from './admin/login/login.component';
import { bootstrapApplication } from '@angular/platform-browser';

// bootstrap standalone components
bootstrapApplication(AppComponent);

@NgModule({
  declarations: [
    
  ],
  // standalone components, directives, and pipes are imported
  imports: [
    AppComponent,
    AudioComponent,
    DanceFloorComponent,
    DancerComponent,
    FriendsComponent,
    AudioListComponent,
    ToolbarComponent,
    StarsComponent,
    ChatComponent,
    AudioControlsComponent,
    SettingsComponent,
    LoginComponent,
    BrowserModule,
    FormsModule,
    NgbModule,
    ColorPickerDirective,
    CommonModule,
    ToastrModule.forRoot(), // ToastrModule added
  ],
  providers: [
    provideHttpClient(),
    provideFirebaseApp(() => initializeApp(environment.firebase))
  ],
})
export class AppModule { }