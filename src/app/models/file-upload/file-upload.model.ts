export class FileUpload {
    key?: string;
    url?: string;
    name?: string;
    file?: File;

    constructor(name: any, file: any) {
        this.name = name
        this.file = file
    }

    
}
