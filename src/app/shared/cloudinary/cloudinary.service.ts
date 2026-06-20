import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment.development';

export interface CloudinaryUploadProgress {
    percentage: number;
    url?: string;
}

@Injectable({
    providedIn: 'root'
})
export class CloudinaryService {

    private readonly cloudName = environment.cloudinary.cloudName;
    private readonly uploadPreset = environment.cloudinary.uploadPreset;
    private readonly uploadUrl = `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`;

    constructor(private http: HttpClient) { }

    /**
     * Uploads a file to Cloudinary using an unsigned upload preset and
     * reports progress the same way AngularFireStorage's
     * uploadTask.percentageChanges() used to.
     */
    upload(file: File): Observable<CloudinaryUploadProgress> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', this.uploadPreset);

        return this.http.post(this.uploadUrl, formData, {
            reportProgress: true,
            observe: 'events'
        }).pipe(
            map((event: HttpEvent<any>) => {
                switch (event.type) {
                    case HttpEventType.UploadProgress:
                        const percentage = event.total ? Math.round((100 * event.loaded) / event.total) : 0;
                        return { percentage };
                    case HttpEventType.Response:
                        return { percentage: 100, url: event.body?.secure_url };
                    default:
                        return { percentage: 0 };
                }
            })
        );
    }
}
