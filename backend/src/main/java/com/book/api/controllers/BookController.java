package com.book.api.controllers;

import com.book.api.dtos.BookDto;
import com.book.api.services.BookService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/v1/books")
@CrossOrigin
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/add-book")
    public ResponseEntity<BookDto> addBook(@RequestPart String bookDtoJson,
                                           @RequestPart(required = false)MultipartFile file) throws IOException {
        if(file == null || file.isEmpty()) file = null;
        BookDto bookDto = getBookDto(bookDtoJson);
        return ResponseEntity.status(HttpStatus.CREATED).body(bookService.addBook(bookDto, file));
    }

    @GetMapping("/all-books")
    public ResponseEntity<List<BookDto>>getAllBooks(){
        return ResponseEntity.ok(bookService.getAllBooks());
    }

    @GetMapping("/get-book/{isbn}")
    public ResponseEntity<BookDto> getBook(@PathVariable Long isbn) {
        return ResponseEntity.ok(bookService.getBook(isbn));
    }

   @PutMapping("/update-book/{isbn}")
   public ResponseEntity<BookDto> updateBook(@PathVariable Long isbn,
                                             @RequestPart(required = false) MultipartFile file,
                                             @RequestPart String bookDtoJson) throws IOException{
       if(file== null || file.isEmpty()) file = null;
       BookDto bookDto = getBookDto(bookDtoJson);
       return ResponseEntity.ok(bookService.updateBook(isbn, bookDto, file));
   }

    @DeleteMapping("/delete-book/{isbn}")
    public ResponseEntity<String> deleteBook(@PathVariable Long isbn) throws IOException {
        return ResponseEntity.ok(bookService.deleteBook(isbn));
    }

    private BookDto getBookDto(String bookDtoJson) {
        BookDto bookDto = new BookDto();
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            bookDto = objectMapper.readValue(bookDtoJson, BookDto.class);
        } catch(JsonProcessingException e) {
            log.info("Exception in converting string to JSON : {}", e.getMessage());
        }

        return bookDto;
    }
}